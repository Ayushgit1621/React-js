import conf from '../conf/conf.js';
import {Client, Account, ID} from "appwrite";

// An auth service class Handles all Appwrite user authentication in one place
export class AuthService{
    client = new Client();
    account; // Created in constructor after client gets URL and Project ID

    // Runs automatically when new AuthService() is created to connect to your Appwrite project
    constructor(){
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId);

        this.account=new Account(this.client);
    }

    // 1. Creates a new account, then logs the user in right away
    async createAccount({email,password,name}){
        try{
            const userAccount= await this.account.create(ID.unique(),email,password,name)
            if(userAccount) {
                return this.login({email, password})
            }
            else{
                    return userAccount;
                }
        }
        catch(error){
            throw error;
        }
    }

    // 2. Logs an existing user in using email and password
    async login({email,password}){
        try{
           return await this.account.createEmailPasswordSession(email,password)
        }
        catch(error){
            throw error;
        }
    }

    // 3. Checks if a user is currently logged in
    async getCurrentUser(){
        try{
            return await this.account.get();
        }
        catch(error){
            console.log("Appwrite service :: getCurrentUser :: error", error); 
        }

        return null;
    }

    // 4. Logs the user out from all devices (use deleteSession('current') for current device only)
    async logout(){
        try{
            await this.account.deleteSessions();
        }
        catch(error){
            console.log("Appwrite service :: logout :: error", error);
        }
    }
}

// Create and export one ready-to-use object so any component can call authService.login(), etc.
const authService= new AuthService();

export default authService;

// Services are designed as such that only the auth file knows how the service works and needs to be edited only from here