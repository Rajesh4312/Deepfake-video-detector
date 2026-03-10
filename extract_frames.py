import cv2
import os

def extract_frames(video_path, output_folder, frame_rate=1):
    """
    Extracts frames from a video file.
    
    :param video_path: Path to the video file
    :param output_folder: Folder to save extracted frames
    :param frame_rate: Number of frames to extract per second
    """
    # Create the output folder if it doesn’t exist
    os.makedirs(output_folder, exist_ok=True)

    # Open the video file
    cap = cv2.VideoCapture(video_path)

    # Check if the video was opened successfully
    if not cap.isOpened():
        print("Error: Cannot open video file.")
        return

    fps = int(cap.get(cv2.CAP_PROP_FPS))  # Get frames per second
    frame_interval = max(1, fps // frame_rate)  # Interval between frames

    frame_count = 0
    saved_count = 0

    while True:
        ret, frame = cap.read()
        if not ret:
            break  # Exit when no more frames

        if frame_count % frame_interval == 0:
            frame_filename = os.path.join(output_folder, f"frame_{saved_count:04d}.jpg")
            cv2.imwrite(frame_filename, frame)  # Save frame as image
            saved_count += 1

        frame_count += 1

    cap.release()
    print(f"Extracted {saved_count} frames and saved in '{output_folder}'.")

# Example usage
if __name__ == "__main__":
    video_path = "video1.mp4"  # Change this to your video file path
    output_folder = "extracted_frames"
    extract_frames(video_path, output_folder)
