import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiPlus, FiMinus, FiUpload } from 'react-icons/fi';
import API from '../../utils/api';
import './AdminForm.css';

const AdminForm = ({ title, apiPath, backPath, fields }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const initialState = fields.reduce((acc, f) => {
    if (f.type === 'array') acc[f.name] = [''];
    else acc[f.name] = f.default ?? '';
    return acc;
  }, {});

  const [form, setForm] = useState(initialState);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      API.get(`/${apiPath}/all`)
        .then(res => {
          const item = res.data.data.find(i => i._id === id);
          if (item) {
            const populated = fields.reduce((acc, f) => {
              if (f.type === 'array') acc[f.name] = item[f.name]?.length ? item[f.name] : [''];
              else acc[f.name] = item[f.name] ?? '';
              return acc;
            }, {});
            setForm(populated);
            setPreview(item.image);
          }
        });
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleArrayChange = (field, index, value) => {
    setForm(f => {
      const arr = [...f[field]];
      arr[index] = value;
      return { ...f, [field]: arr };
    });
  };

  const addArrayItem = (field) => setForm(f => ({ ...f, [field]: [...f[field], ''] }));
  const removeArrayItem = (field, index) => setForm(f => ({ ...f, [field]: f[field].filter((_, i) => i !== index) }));

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      fields.forEach(f => {
        if (f.type === 'array') {
          const filtered = form[f.name].filter(Boolean);
          fd.append(f.name, JSON.stringify(filtered));
        } else if (f.type === 'checkbox') {
          fd.append(f.name, form[f.name]);
        } else {
          fd.append(f.name, form[f.name]);
        }
      });
      if (image) fd.append('image', image);

      if (isEdit) {
        await API.put(`/${apiPath}/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Updated successfully!');
      } else {
        await API.post(`/${apiPath}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Created successfully!');
      }
      navigate(backPath);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-list-header">
        <div>
          <h1 className="admin-page-title">{isEdit ? `Edit ${title}` : `Add New ${title}`}</h1>
          <p className="admin-page-sub">{isEdit ? 'Update details below' : 'Fill in the details below'}</p>
        </div>
        <Link to={backPath} className="btn btn-outline">← Back</Link>
      </div>

      <div className="admin-form-card">
        <form onSubmit={handleSubmit}>
          {/* Image Upload */}
          <div className="form-group">
            <label className="form-label">Package Image {!isEdit && '*'}</label>
            <div className="image-upload-area" onClick={() => document.getElementById('imgInput').click()}>
              {preview ? (
                <img src={preview} alt="Preview" className="img-preview" />
              ) : (
                <div className="upload-placeholder">
                  <FiUpload size={28} />
                  <p>Click to upload image</p>
                  <small>JPG, PNG, WebP (max 5MB)</small>
                </div>
              )}
            </div>
            <input id="imgInput" type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
          </div>

          {/* Dynamic Fields */}
          {fields.map(f => {
            if (f.type === 'array') {
              return (
                <div key={f.name} className="form-group">
                  <label className="form-label">{f.label}</label>
                  {form[f.name].map((val, i) => (
                    <div key={i} className="array-row">
                      <input
                        className="form-control"
                        value={val}
                        onChange={e => handleArrayChange(f.name, i, e.target.value)}
                        placeholder={f.placeholder || `${f.label} item`}
                      />
                      <button type="button" className="array-btn remove" onClick={() => removeArrayItem(f.name, i)} disabled={form[f.name].length === 1}>
                        <FiMinus />
                      </button>
                    </div>
                  ))}
                  <button type="button" className="array-btn add" onClick={() => addArrayItem(f.name)}>
                    <FiPlus /> Add {f.label}
                  </button>
                </div>
              );
            }
            if (f.type === 'textarea') {
              return (
                <div key={f.name} className="form-group">
                  <label className="form-label">{f.label} {f.required && '*'}</label>
                  <textarea name={f.name} className="form-control" value={form[f.name]} onChange={handleChange} rows={4} placeholder={f.placeholder} required={f.required} />
                </div>
              );
            }
            if (f.type === 'select') {
              return (
                <div key={f.name} className="form-group">
                  <label className="form-label">{f.label}</label>
                  <select name={f.name} className="form-control" value={form[f.name]} onChange={handleChange}>
                    {f.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
              );
            }
            if (f.type === 'checkbox') {
              return (
                <div key={f.name} className="form-group checkbox-group">
                  <label>
                    <input type="checkbox" name={f.name} checked={form[f.name]} onChange={handleChange} />
                    <span>{f.label}</span>
                  </label>
                </div>
              );
            }
            return (
              <div key={f.name} className="form-group">
                <label className="form-label">{f.label} {f.required && '*'}</label>
                <input
                  type={f.type || 'text'} name={f.name}
                  className="form-control" value={form[f.name]}
                  onChange={handleChange} placeholder={f.placeholder}
                  required={f.required}
                />
              </div>
            );
          })}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : (isEdit ? '💾 Update' : '✅ Create')}
            </button>
            <Link to={backPath} className="btn btn-outline">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminForm;
