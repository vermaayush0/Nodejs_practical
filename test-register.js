const axios = require('axios');

async function test() {
  try {
    const res = await axios.post('http://localhost:3000/register', {
      name: 'testuser',
      password: 'password',
      gender: 'Male',
      number: 1234567890
    });
    console.log(res.data);
  } catch (err) {
    console.error(err.response ? err.response.data : err.message);
  }
}

test();
