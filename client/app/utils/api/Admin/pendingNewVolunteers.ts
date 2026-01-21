import axios from 'axios';
import { getAuthHeaders } from '../authHelper';
import { DEMO_MODE } from '@/app/utils/demo/DemoContext';
import { DEMO_PENDING_VOLUNTEERS } from '@/app/utils/demo/demoData';

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export const PendingNewVolunteers = async () => {
    if (DEMO_MODE) return { success: true, data: DEMO_PENDING_VOLUNTEERS };
    try {
        const response = await axios.get(`${backendUrl}/api/admin/pending-volunteers`, {
            headers: await getAuthHeaders()
        });
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch pending new Volunteers');
    }
};
