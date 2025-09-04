// Simple client-side database for user tracking
class UserDatabase {
    constructor() {
        this.dbName = 'pearlLightDB';
        this.init();
    }

    init() {
        if (!localStorage.getItem(this.dbName)) {
            localStorage.setItem(this.dbName, JSON.stringify({
                users: [],
                accessLog: []
            }));
        }
    }

    // Add new user
    addUser(name, email) {
        const db = this.getDatabase();
        const existingUser = db.users.find(user => user.email === email);
        
        if (existingUser) {
            // Update existing user
            existingUser.name = name;
            existingUser.lastAccess = new Date().toISOString();
            existingUser.accessCount = (existingUser.accessCount || 0) + 1;
        } else {
            // Add new user
            db.users.push({
                id: Date.now(),
                name: name,
                email: email,
                firstAccess: new Date().toISOString(),
                lastAccess: new Date().toISOString(),
                accessCount: 1
            });
        }

        // Log access
        db.accessLog.push({
            id: Date.now(),
            email: email,
            timestamp: new Date().toISOString(),
            action: 'login'
        });

        this.saveDatabase(db);
        return existingUser || db.users[db.users.length - 1];
    }

    // Get user by email
    getUser(email) {
        const db = this.getDatabase();
        return db.users.find(user => user.email === email);
    }

    // Get all users
    getAllUsers() {
        const db = this.getDatabase();
        return db.users;
    }

    // Get access log
    getAccessLog() {
        const db = this.getDatabase();
        return db.accessLog;
    }

    // Get database
    getDatabase() {
        return JSON.parse(localStorage.getItem(this.dbName));
    }

    // Save database
    saveDatabase(db) {
        localStorage.setItem(this.dbName, JSON.stringify(db));
    }

    // Export data (for admin purposes)
    exportData() {
        const db = this.getDatabase();
        const dataStr = JSON.stringify(db, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = 'pearl_light_user_data.json';
        link.click();
        
        URL.revokeObjectURL(url);
    }

    // Clear database (for testing)
    clearDatabase() {
        localStorage.removeItem(this.dbName);
        this.init();
    }
}

// Initialize database
const userDB = new UserDatabase();

// Export for use in other files
window.UserDatabase = UserDatabase;
window.userDB = userDB;
