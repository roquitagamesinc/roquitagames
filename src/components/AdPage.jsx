import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebaseConfig';
import { collection, query, where, getDocs } from 'firebase/firestore';

function AdPage() {
    const { shortCode } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchLink = async () => {
            try {
                const q = query(collection(db, "links"), where("shortCode", "==", shortCode));
                const querySnapshot = await getDocs(q);

                if (querySnapshot.empty) {
                    setError("Link not found.");
                } else {
                    const docData = querySnapshot.docs[0].data();
                    const longUrl = docData.longUrl;

                    // Redirect after a delay (e.g., 5 seconds)
                    setTimeout(() => {
                        window.location.href = longUrl;
                    }, 5000);
                }
            } catch (e) {
                console.error("Error fetching link: ", e);
                setError("Failed to fetch link.");
            } finally {
                setLoading(false);
            }
        };

        fetchLink();
    }, [shortCode]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h1>You are being redirected...</h1>
            <p>Please wait while we redirect you to your destination.</p>
            {/* Placeholder for an ad */}
            <div style={{ margin: '20px 0', padding: '20px', border: '1px solid #ccc' }}>
                <p>Ad Placeholder</p>
            </div>
        </div>
    );
}

export default AdPage;
