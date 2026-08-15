import ImageKit from "imagekit";

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT!,
});

export async function uploadImage(file: Express.Multer.File): Promise<string>{
    const result = await imagekit.upload({
        fileName: file.originalname, 
        file: file.buffer,
    })
    
    return result.thumbnailUrl;
}
