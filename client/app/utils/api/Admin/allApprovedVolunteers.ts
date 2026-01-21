import axios from 'axios';
import { getAuthHeaders } from '../authHelper';
import { DEMO_MODE } from '@/app/utils/demo/DemoContext';
import { DEMO_APPROVED_VOLUNTEERS } from '@/app/utils/demo/demoData';

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export const allApprovedVolunteers = async () => {
    if (DEMO_MODE) return { success: true, data: DEMO_APPROVED_VOLUNTEERS };
    try {
        const response = await axios.get(`${backendUrl}/api/admin/approved-volunteers`, {
            headers: await getAuthHeaders()
        });
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch pending new Volunteers');
    }
};
