from tensorflow.keras.preprocessing.image import ImageDataGenerator

gen = ImageDataGenerator()

flow = gen.flow_from_directory(
    "Dataset/Train",
    target_size=(128, 128),
    batch_size=1,
    class_mode='binary'
)

print("\nCLASS INDICES:")
print(flow.class_indices)
