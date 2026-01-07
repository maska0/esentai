// src/firebase/adminSetup.js
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./config";

export const setupAdmin = async () => {
    try {
        // Пробуем создать админа
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            "admin@esentai.com",
            "admin123"
        );
        
        // Сохраняем в Firestore как админа
        await setDoc(doc(db, "admins", userCredential.user.uid), {
            email: "admin@esentai.com",
            isAdmin: true,
            createdAt: new Date()
        });
        
        console.log("Admin user created successfully!");
        return true;
    } catch (error) {
        if (error.code === "auth/email-already-in-use") {
            console.log("Admin user already exists");
        } else {
            console.error("Error creating admin:", error);
        }
        return false;
    }
};