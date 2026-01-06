export default async function handler(req, res) {
  const plate = req.query.plate;

  if (!plate) {
    return res.status(400).json({ error: 'Plate is required' });
  }

  const response = await fetch(
    `https://api.autorigin.com/v1/vehicle?plate=${plate}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.AUTORIGIN_KEY}`
      }
    }
  );

  if (!response.ok) {
    return res.status(404).json({ error: 'Vehicle not found' });
  }

  const data = await response.json();

  res.status(200).json({
    brand: data.brand,
    model: data.model
  });
}
