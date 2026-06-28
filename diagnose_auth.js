async function diagnose() {
    const email = 'bhavya@gmail.com';
    const password = '123';
    const baseUrl = 'http://localhost:8080/api/auth';

    console.log(`--- Testing Login for ${email} ---`);
    try {
        const loginRes = await fetch(`${baseUrl}/authenticate`, {

            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        console.log(`Status: ${loginRes.status}`);
        const loginData = await loginRes.text();
        console.log(`Response: ${loginData}`);
    } catch (err) {
        console.error(`Login error: ${err.message}`);
    }

    console.log(`\n--- Testing Registration for a new user ---`);
    const diagEmail = `diag_${Date.now()}@test.com`;
    try {
        const regRes = await fetch(`${baseUrl}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                fullName: 'Diag User',
                email: diagEmail,
                password: 'password123'
            })
        });
        console.log(`Status: ${regRes.status}`);
        const regData = await regRes.text();
        console.log(`Response: ${regData}`);
    } catch (err) {
        console.error(`Registration error: ${err.message}`);
    }
}

diagnose();
