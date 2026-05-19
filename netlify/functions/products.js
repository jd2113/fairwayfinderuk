exports.handler = async function() {
  const token = process.env.AIRTABLE_TOKEN;
  const baseId = process.env.AIRTABLE_BASE_ID;

  if (!token || !baseId) {
    return { statusCode: 200, body: JSON.stringify({ records: [] }) };
  }

  try {
    const res = await fetch(
      `https://api.airtable.com/v0/${baseId}/Products?pageSize=100`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const data = await res.json();
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    };
  } catch (e) {
    return { statusCode: 200, body: JSON.stringify({ records: [] }) };
  }
};
