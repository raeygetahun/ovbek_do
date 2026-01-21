import axios from 'axios';
import { getAuthHeaders } from '../authHelper';
import { DEMO_MODE } from '@/app/utils/demo/DemoContext';
import { DEMO_PENDING_APPLICATIONS } from '@/app/utils/demo/demoData';

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export const PendingtimeSlotApp = async () => {
    if (DEMO_MODE) return { success: true, data: DEMO_PENDING_APPLICATIONS };
    try {
        const response = await axios.get(`${backendUrl}/api/application/pending-timeslots`, {
            headers: await getAuthHeaders()
        });
        return response.data;
    } catch (error) {
        throw new Error('Failed to fetch pending appointments');
    }
};
