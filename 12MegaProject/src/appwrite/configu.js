import conf from '../conf/conf.js';
import {Client, Account, ID, Databases, Storage, Query} from "appwrite";

export class DBService{
    client = new Client();
    databases;
    storage;

    constructor(){
        this.client
                .setEndpoint(conf.appwriteUrl)
                .setProject(conf.appwriteProjectId);

        this.databases=  new Databases(this.client);
        this.storage= new Storage(this.client);
    }
    async createPost({title, slug, content, featuredimg, status, userID}){
        try{
            return await this.databases.createDocument(conf.appwriteDBId, conf.appwritecollecnId, slug,{
                title,
                content,
                featuredimg,
                status,
                userID,
            } )
        }
        catch(error){
            console.log("Appwrite service :: createPost :: error", error);
            
        }
    }
    async updatePost(slug,{title, content, featuredimg, status}){
        try{
            return await this.databases.updateDocument(conf.appwriteDBId, conf.appwritecollecnId, slug,{
                title,
                content,
                featuredimg,
                status,
            } )
        }
        catch(error){
            console.log("Appwrite service :: updatePost :: error", error);
            
        }
    }
    async deletePost(slug){
        try{
            await this.databases.deleteDocument(conf.appwriteDBId, conf.appwritecollecnId, slug,)
            return true; // we return this and by frontend we handle this 
        }
        catch(error){
            console.log("Appwrite service :: deletePost :: error", error);
            return false;
        }
    }
    async getPost(slug){
        try{
        return await this.databases.getDocument(conf.appwriteDBId, conf.appwritecollecnId, slug)
        }
        catch(error){
            console.log("Appwrite service :: getPost :: error", error);
        return false    
        }
    }
    async getPosts(queries = [Query.equal("status","active")]){
        try{
            return await this.databases.listDocuments(
                conf.appwriteDBId, conf.appwritecollecnId,queries
            )
        }
        catch(error){
            console.log("Appwrite service :: getPosts :: error", error);
            return false;
        }
    }
    }

const dbService =new DBService()
export default dbService;