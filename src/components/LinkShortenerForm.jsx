import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { db } from '../firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';

function LinkShortenerForm() {
    const [longUrl, setLongUrl] = useState('');
    const [shortUrl, setShortUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const generateShortCode = () => {
        // Simple short code generation, for a real application, you'd want a more robust solution
        return Math.random().toString(36).substring(2, 8);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setShortUrl('');

        try {
            const shortCode = generateShortCode();
            const docRef = await addDoc(collection(db, "links"), {
                longUrl: longUrl,
                shortCode: shortCode,
                createdAt: new Date(),
            });
            setShortUrl(`https://roco.li/${shortCode}`);
        } catch (e) {
            console.error("Error adding document: ", e);
            setError("Failed to shorten link. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <input
                type="url"
                value={longUrl}
                onChange={(e) => setLongUrl(e.target.value)}
                placeholder="Enter your long URL"
                required
            />
            <button type="submit" disabled={loading}>
                {loading ? 'Shortening...' : 'Shorten'}
            </button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {shortUrl && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    <p>Shortened URL:</p>
                    <a href={shortUrl} target="_blank" rel="noopener noreferrer">
                        {shortUrl}
                    </a>
                </motion.div>
            )}
        </motion.form>
    );
}

export default LinkShortenerForm;
