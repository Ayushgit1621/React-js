// This file is used to cofigure the env variable like in the prduction grade apps

// To call the env varibale separately, everytime we need them is kind of inefficient, hence we put that configuration here itself 

//calling the env variable several times may result in it not getting loaded few times also hence we need to get it loaded just once

// This happens bcz the env variables are expected to be in completely textual string with no numbers but in the IDs that we got for our DBs we had those too, hence not able to load (specially in TS it gives issues)

const conf ={
    appwriteUrl:String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteDBId:(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwritecollecnId:(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
    appwriteBucketId:(import.meta.env.VITE_APPWRITE_BUCKET_ID),
}

// now we just need to use the value "appwriteUrl" and it gives the string value even if it is an empty string 


export default conf 
