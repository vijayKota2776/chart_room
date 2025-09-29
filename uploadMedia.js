export async function uploadMedia(mediaFile) {
    try {
        console.log('Uploading media file:', mediaFile);
        
        // Create references to Firebase Storage
        const bucketRef = firebase.storage().ref();
        const folderRef = bucketRef.child('media');
        
        // Create unique filename with timestamp to avoid conflicts
        const timestamp = Date.now();
        const fileName = `${timestamp}_${mediaFile.name}`;
        const fileRef = folderRef.child(fileName);

        // Upload the file to Firebase Storage
        const uploadTask = await fileRef.put(mediaFile);
        console.log('File uploaded successfully:', uploadTask);

        // Get the download URL
        const downloadURL = await fileRef.getDownloadURL();
        console.log('Download URL:', downloadURL);

        return downloadURL;
        
    } catch (error) {
        console.error('Error uploading media:', error);
        throw error;
    }
}