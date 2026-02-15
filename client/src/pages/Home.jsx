import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Home() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get('/api/students');
      setStudents(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching students:', error);
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchStudents();
      return;
    }
    try {
      const response = await axios.get(`/api/students/search?query=${searchQuery}`);
      setStudents(response.data.data);
    } catch (error) {
      console.error('Error searching students:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await axios.delete(`/api/students/${id}`);
        setMessage('Student deleted successfully!');
        fetchStudents();
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        console.error('Error deleting student:', error);
      }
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
        <div className="col-12">
          {message && (
            <div className="alert alert-success alert-dismissible fade show" role="alert">
              <i className="bi bi-check-circle-fill"></i> {message}
              <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
            </div>
          )}

          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2><i className="bi bi-people-fill"></i> Student Records</h2>
            <div className="d-flex gap-2">
              <form className="d-flex" onSubmit={handleSearch}>
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="btn btn-outline-primary" type="submit">
                  <i className="bi bi-search"></i> Search
                </button>
              </form>
              <Link to="/add" className="btn btn-primary">
                <i className="bi bi-plus-circle"></i> Add New Student
              </Link>
            </div>
          </div>

          {students.length > 0 ? (
            <>
              <div className="table-responsive">
                <table className="table table-striped table-hover">
                  <thead className="table-dark">
                    <tr>
                      <th><i className="bi bi-hash"></i> Sr No.</th>
                      <th><i className="bi bi-person"></i> Name</th>
                      <th><i className="bi bi-envelope"></i> Email</th>
                      <th><i className="bi bi-geo-alt"></i> City</th>
                      <th><i className="bi bi-telephone"></i> Contact</th>
                      <th><i className="bi bi-star"></i> SGPA</th>
                      <th><i className="bi bi-gear"></i> Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student, index) => (
                      <tr key={student._id}>
                        <td>{index + 1}</td>
                        <td>{student.name}</td>
                        <td>{student.email}</td>
                        <td>{student.city}</td>
                        <td>{student.contact}</td>
                        <td>{student.sgpa}</td>
                        <td>
                          <Link to={`/edit/${student._id}`} className="btn btn-sm btn-warning">
                            <i className="bi bi-pencil"></i> Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(student._id)}
                            className="btn btn-sm btn-danger"
                          >
                            <i className="bi bi-trash"></i> Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-3">
                <p className="text-muted">
                  <i className="bi bi-info-circle"></i> Total Records: <strong>{students.length}</strong>
                </p>
              </div>
            </>
          ) : (
            <div className="alert alert-info">
              <i className="bi bi-info-circle-fill"></i> No student records found.{' '}
              <Link to="/add" className="alert-link">Add a new record</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
