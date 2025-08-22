import { useState } from 'react';
import './App.css';
import schoolBusImage from './school-bus-vector-illustration.jpg';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    email: '',
    company: '',
    companyAddress: '',
    companyPhone: '',
    companyEmail: '',
    contactName: '',
    contactPhone: '',
    date: '',
    pickup: '',
    pickupAddress: '',
    time: '',
    destination: '',
    destinationAddress: '',
    returnTime: '',
    additionalDestinations: '',
    howMany: 1,
    additionalInfo: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleReset = () => {
    setFormData({
      name: '',
      address: '',
      phone: '',
      email: '',
      company: '',
      companyAddress: '',
      companyPhone: '',
      companyEmail: '',
      contactName: '',
      contactPhone: '',
      date: '',
      pickup: '',
      pickupAddress: '',
      time: '',
      destination: '',
      destinationAddress: '',
      returnTime: '',
      additionalDestinations: '',
      howMany: 1,
      additionalInfo: ''
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Form submitted successfully!');
  };

  return (
    <div className="container">
      <h1>WNYBUS Charter Form</h1>
      <h2>Thank You for choosing WNYBUS</h2>
      <form onSubmit={handleSubmit}>
        <section>
          <h3>Personal Information</h3>
          <label>Name:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          <label>Address:</label>
          <input type="text" name="address" value={formData.address} onChange={handleChange} required />
          <label>Phone Number:</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </section>

        <section>
          <h3>Company/School Info (if applicable)</h3>
          <label>Company/School Name:</label>
          <input type="text" name="company" value={formData.company} onChange={handleChange} />
          <label>Address:</label>
          <input type="text" name="companyAddress" value={formData.companyAddress} onChange={handleChange} />
          <label>Phone Number:</label>
          <input type="tel" name="companyPhone" value={formData.companyPhone} onChange={handleChange} />
          <label>Email:</label>
          <input type="email" name="companyEmail" value={formData.companyEmail} onChange={handleChange} />
        </section>

        <section>
          <h3>Contact Information</h3>
          <label>Contact Name:</label>
          <input type="text" name="contactName" value={formData.contactName} onChange={handleChange} required />
          <label>Contact Phone:</label>
          <input type="tel" name="contactPhone" value={formData.contactPhone} onChange={handleChange} required />
        </section>

        <section>
          <h3>Charter Information</h3>
          <label>Date of Charter:</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
          <label>Pickup Location Name:</label>
          <input type="text" name="pickup" value={formData.pickup} onChange={handleChange} required />
          <label>Pickup Address:</label>
          <input type="text" name="pickupAddress" value={formData.pickupAddress} onChange={handleChange} required />
          <label>Pickup Time:</label>
          <input type="time" name="time" value={formData.time} onChange={handleChange} required />
          <label>Destination Name:</label>
          <input type="text" name="destination" value={formData.destination} onChange={handleChange} required />
          <label>Destination Address:</label>
          <input type="text" name="destinationAddress" value={formData.destinationAddress} onChange={handleChange} required />
          <label>Return Pickup Time:</label>
          <input type="time" name="returnTime" value={formData.returnTime} onChange={handleChange} required />
          <label>Additional Destinations:</label>
          <input type="text" name="additionalDestinations" value={formData.additionalDestinations} onChange={handleChange} />
          <label>How Many Buses (Max 44/passengers):</label>
          <input type="number" name="howMany" value={formData.howMany} onChange={handleChange} min="1" max="44" required />
        </section>

        <section>
          <h3>Additional Information</h3>
          <label>Notes:</label>
          <textarea name="additionalInfo" value={formData.additionalInfo} onChange={handleChange} />
        </section>

        <div className="form-buttons">
          <button type="button" onClick={handleReset}>Reset</button>
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default App;
