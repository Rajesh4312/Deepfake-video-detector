import cv2
import dlib
import os

# Load Dlib's face detector
detector = dlib.get_frontal_face_detector()

def detect_faces(input_folder, output_folder):
    """
    Detects faces in images from the input folder and saves them in the output folder.

    :param input_folder: Path to folder containing extracted frames
    :param output_folder: Path to save images with detected faces
    """
    os.makedirs(output_folder, exist_ok=True)

    # Get all frame images from the input folder
    image_files = [f for f in os.listdir(input_folder) if f.endswith(".jpg")]

    for img_file in image_files:
        img_path = os.path.join(input_folder, img_file)
        image = cv2.imread(img_path)

        # Convert image to grayscale (Dlib works better in grayscale)
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

        # Detect faces
        faces = detector(gray)

        # Draw bounding boxes around detected faces
        for face in faces:
            x, y, w, h = face.left(), face.top(), face.width(), face.height()
            cv2.rectangle(image, (x, y), (x + w, y + h), (0, 255, 0), 2)

        # Save the processed image
        output_path = os.path.join(output_folder, img_file)
        cv2.imwrite(output_path, image)

    print(f"Face detection completed. Processed images are saved in '{output_folder}'.")

# Example usage
if __name__ == "__main__":
    input_folder = "extracted_frames"  # Folder with extracted frames
    output_folder = "faces_detected"   # Folder to save face-detected images
    detect_faces(input_folder, output_folder)
