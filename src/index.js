async function runExample() {
    try {
        await userModel.createUserTable();
        await userModel.addUser('dev_user', 'dev@example.com');
        
        // Fetch and display users
        const users = await userModel.getAllUsers();
        console.log("Current users in database:", users);
        
    } catch (err) {
        console.error('Database Error:', err);
    }
}