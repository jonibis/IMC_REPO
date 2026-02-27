const DB_NAME = " imc_app_db";
const DB_VERSION = 1; //versão do DB
const DB_USERS = "users"; //Nome da Tabela
 
function openDB(){
 
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) =>{
            const db = event.target.result;

            if(!db.objectStoreNames.contains(DB_USERS)){
                const store = db.createObjectStore(DB_USERS, {
                    KeyPath: "id",
                    autoIncrement : true
                });
 
                store.createIndex("email_unique", "email", {unique: true});
            }
        };
 
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
 
    });
}

async function addUser(user){
    
    
}
 