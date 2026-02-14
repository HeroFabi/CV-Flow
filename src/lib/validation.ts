export const validators = {
    email: (email: string) => {
        if (!email) return true; // allow empty
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },
    phone: (phone: string) => {
        if (!phone) return true;
        // Basic Polish phone validation: 9 digits, optional spaces/dashes
        const clean = phone.replace(/[\s-]/g, '');
        return /^\d{9}$/.test(clean);
    },
    url: (url: string) => {
        if (!url) return true;
        try {
            // Add protocol if missing for validation check
            const toCheck = url.startsWith('http') ? url : `https://${url}`;
            new URL(toCheck);
            return true;
        } catch {
            return false;
        }
    }
};

export const formatters = {
    phone: (phone: string) => {
        if (!phone) return '';
        const clean = phone.replace(/\D/g, ''); // removed spaces/dashes
        if (clean.length === 9) {
            return `${clean.slice(0, 3)} ${clean.slice(3, 6)} ${clean.slice(6)}`;
        }
        return phone;
    },
    url: (url: string) => {
        if (!url) return '';
        if (url.startsWith('http')) return url;
        return `https://${url}`;
    }
};
