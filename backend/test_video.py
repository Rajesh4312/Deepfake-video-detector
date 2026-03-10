import tensorflow as tf
import numpy as np
import cv2
import argparse
import os
import json
import dlib

print("RUNNING FINAL TEST_VIDEO.PY")

# ---------------- CONFIG ----------------
IMG_SIZE = 128
REAL_THRESHOLD = 0.65
FAKE_THRESHOLD = 0.35
MIN_REQUIRED_FACES = 25
MIN_CONFIDENCE = 75

os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'

# -------------- ARGUMENTS ----------------
parser = argparse.ArgumentParser(description="Deepfake Detector")
parser.add_argument("video_path", help="Path to the video file")
args = parser.parse_args()

video_path = os.path.abspath(args.video_path)
video_path = os.path.normpath(video_path)

# ✅ DEBUG: print exact video path
print("DEBUG_VIDEO_PATH:", video_path)

# ✅ DEBUG: print file size
if os.path.exists(video_path):
    print("DEBUG_FILE_SIZE:", os.path.getsize(video_path), "bytes")

if not os.path.isfile(video_path):
    print(json.dumps({
        "error": f"Video file not found at {video_path}"
    }))
    exit(1)

# -------------- LOAD MODEL ----------------
model = tf.keras.models.load_model("deepfake_detector.h5")

# Warm-up model
dummy = np.zeros((1, IMG_SIZE, IMG_SIZE, 3), dtype=np.float32)
model.predict(dummy, verbose=0)

# -------------- FACE DETECTOR -------------
detector = dlib.get_frontal_face_detector()

# -------------- VIDEO ---------------------
cap = cv2.VideoCapture(video_path)

real_count = 0
fake_count = 0
processed_faces = 0
frame_count = 0

while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break

    frame_count += 1

    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    faces = detector(gray)

    if len(faces) == 0:
        continue

    face = max(faces, key=lambda f: f.width() * f.height())
    x, y, w, h = face.left(), face.top(), face.width(), face.height()

    face_img = frame[y:y+h, x:x+w]
    if face_img.size == 0:
        continue

    face_img = cv2.resize(face_img, (IMG_SIZE, IMG_SIZE))
    face_img = face_img.astype("float32") / 255.0
    face_img = np.expand_dims(face_img, axis=0)

    pred = model.predict(face_img, verbose=0)[0][0]

    if pred > REAL_THRESHOLD:
        real_count += 1
        processed_faces += 1
    elif pred < FAKE_THRESHOLD:
        fake_count += 1
        processed_faces += 1

cap.release()

print("DEBUG_TOTAL_FRAMES:", frame_count)
print("DEBUG_REAL_COUNT:", real_count)
print("DEBUG_FAKE_COUNT:", fake_count)

# ---------------- FINAL DECISION ----------------
total_votes = real_count + fake_count

if total_votes < MIN_REQUIRED_FACES:
    print(json.dumps({
        "result": "UNCERTAIN",
        "confidence": "Low",
        "message": "Insufficient facial evidence"
    }))
    exit(0)

real_pct = (real_count / total_votes) * 100
fake_pct = (fake_count / total_votes) * 100
confidence = max(real_pct, fake_pct)

result = "REAL" if real_pct >= fake_pct else "FAKE"

print(json.dumps({
    "result": result,
    "confidence": f"{confidence:.2f}%",
    "faces_used": total_votes,
    "real_frames": real_count,
    "fake_frames": fake_count
}))