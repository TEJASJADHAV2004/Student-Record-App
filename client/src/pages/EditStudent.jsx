import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function EditStudent() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    city: '',
    contact: '',
    sgpa: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudent();
  }, [id]);

  const fetchStudent = async () => {
    try {
      const response = await axios.get(`/api/students/${id}`);
      setFormData(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching student:', error);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'contact') {
      setFormData({ ...formData, [name]: value.replace(/[^0-9]/g, '') });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Client-side validation
    if (!formData.email.endsWith('@gmail.com')) {
      setError('Email must end with @gmail.com');
      return;
    }

    if (formData.contact.length !== 10) {
      setError('Contact number must be exactly 10 digits');
      return;
    }

    const sgpa = parseFloat(formData.sgpa);
    if (sgpa < 0 || sgpa > 10) {
      setError('SGPA must be between 0 and 10');
      return;
    }

    try {
      await axios.put(`/api/students/${id}`, { ...formData, sgpa });
      navigate('/');
    } catch (error) {
      setError(error.response?.data?.message || 'Error updating student record!');
    }
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-8 offset-md-2">
          <h2 className="mb-4">
            <i className="bi bi-pencil-square"></i> Edit Student Record
          </h2>

          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              <i className="bi bi-exclamation-triangle-fill"></i> {error}
              <button type="button" className="btn-close" onClick={() => setError('')}></button>
            </div>
          )}

          <div className="card shadow-sm">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    <i className="bi bi-person"></i> Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    <i className="bi bi-envelope"></i> Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <div className="form-text">Email must end with @gmail.com</div>
                </div>

                <div className="mb-3">
                  <label htmlFor="city" className="form-label">
                    <i className="bi bi-geo-alt"></i> City
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="contact" className="form-label">
                    <i className="bi bi-telephone"></i> Contact
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    maxLength="10"
                    required
                  />
                  <div className="form-text">Contact must be exactly 10 digits</div>
                </div>

                <div className="mb-3">
                  <label htmlFor="sgpa" className="form-label">
                    <i className="bi bi-star"></i> SGPA
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="sgpa"
                    name="sgpa"
                    value={formData.sgpa}
                    onChange={handleChange}
                    step="0.01"
                    min="0"
                    max="10"
                    required
                  />
                  <div className="form-text">SGPA must be between 0 and 10</div>
                </div>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/')}
                  >
                    <i className="bi bi-x-circle"></i> Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <i className="bi bi-check-circle"></i> Update Record
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditStudent;
