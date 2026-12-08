import conf from '../conf.js';
import {Client, Account, ID, Databases, Storage, Query} from "appwrite";

export class Fileupservice{
 client = new Client();
    databases;
    storage;

    constructor(){
        this.client
                .setEndpoint(conf.appwriteUrl)
                .setProject(conf.appwriteProjectId);

        this.databases=  new Databases();
        this.storage= new Storage();
    }
    async uploadFile(file){
        try{
          return await this.storage.createFile(
            conf.appwriteBucketId, ID.unique(),file
          )
        }
        catch(error){
            console.log("Appwrite service :: uploadFile :: error", error);
            return false;           
        }
    }
    async deleteFile(fileID){

        try{
          return await this.storage.deleteFile(
            conf.appwriteBucketId, fileID
          )
        }
        catch(error){
            console.log("Appwrite service :: deleteFile :: error", error);
            return false;
        }
    }
    getFilePreview(fileID){
        return this.storage.getFilePreview(conf.appwriteBucketId, fileID)
    }  
}

const fileup =new Fileupservice();

export default fileup;
