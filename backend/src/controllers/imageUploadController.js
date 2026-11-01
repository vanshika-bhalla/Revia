const cloudinary = require("../../config/cloudinary");

async function uploadImage(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No image uploaded"
            });
        }

        const folder = req.query.folder === "profiles" ? "revia-profiles" : "revia-products";

        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder
                },
                (error, result) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(result);
                    }
                }
            );

            stream.end(req.file.buffer);
        });

        return res.status(200).json({
            message: "Image uploaded successfully",
            imageUrl: result.secure_url
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            message: "Image upload failed"
        });
    }
}

module.exports = {
    uploadImage
};