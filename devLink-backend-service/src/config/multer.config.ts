import path from "path";
import fs from "fs"
import devLogger from "../libs/logger.libs";
import multer from "multer";

const uploadLocation = path.join(process.cwd(),"/newuploads")
const isfileExist= fs.existsSync(uploadLocation)

if(isfileExist){
    devLogger.info(`File Does not Exists, Creating the file on ${uploadLocation}`)

    fs.mkdirSync(uploadLocation,{
        recursive:true
    });
}


const storage= multer.diskStorage({
    destination:uploadLocation,
    filename:(req,file,cb)=>{
        cb(
            null,
            file.fieldname + "-" + Date.now() + path.extname(file.originalname)
        )
    }
})

const upload= multer({
    storage:storage,
    limits:{
        fileSize:1000000
    }
})

export default upload