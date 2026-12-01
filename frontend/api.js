const solarApiBaseUrl = window.SOLAR_API_BASE_URL || window.location.origin;

window.SolarApi = {
    async submitEnquiry(enquiry) {
        const response = await fetch(`${solarApiBaseUrl}/api/enquiries`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'same-origin',
            keepalive: true,
            body: JSON.stringify(enquiry)
        });
        if (!response.ok) {
            throw new Error('Enquiry could not be saved');
        }
        return response.json();
    }
};
