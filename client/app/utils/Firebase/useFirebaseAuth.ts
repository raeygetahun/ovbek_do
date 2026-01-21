import { useEffect, useState } from 'react';
import { User, getIdTokenResult, onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/app/utils/Firebase/config';
import { DEMO_MODE, useDemoContext } from '@/app/utils/demo/DemoContext';
import { DEMO_ADMIN, DEMO_VOLUNTEER } from '@/app/utils/demo/demoData';

type FirebaseAuthState = {
    user: User | null;
    isAdmin: boolean;
    loading: boolean;
};

export const useFirebaseAuth = (): FirebaseAuthState => {
    const demoCtx = useDemoContext();

    const [user, setUser] = useState<User | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(!DEMO_MODE);

    useEffect(() => {
        if (DEMO_MODE) return;

        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (!currentUser) {
                setUser(null);
                setIsAdmin(false);
                setLoading(false);
                return;
            }

            setUser(currentUser);
            try {
                const tokenResult = await getIdTokenResult(currentUser);
                setIsAdmin(tokenResult.claims.admin === true);
            } catch (error) {
                console.error('Error reading auth claims:', error);
                setIsAdmin(false);
            } finally {
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    if (DEMO_MODE && demoCtx) {
        if (!demoCtx.role) {
            return { user: null, isAdmin: false, loading: false };
        }
        const demoUser = demoCtx.role === 'admin' ? DEMO_ADMIN : DEMO_VOLUNTEER;
        return {
            user: {
                email: demoUser.email,
                displayName: demoUser.displayName,
                uid: demoUser.uid,
            } as any,
            isAdmin: demoUser.isAdmin,
            loading: false,
        };
    }

    return { user, isAdmin, loading };
};
