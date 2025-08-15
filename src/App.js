import React, { useState } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #e0f7fa, #80deea);
  padding: 20px;
  font-family: 'Poppins', sans-serif;
`;

const Card = styled(motion.div)`
  background: white;
  border-radius: 15px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  padding: 30px;
  max-width: 500px;
  width: 100%;
  text-align: center;
`;

const Title = styled.h1`
  color: #1a3c34;
  font-size: 2.2em;
  margin-bottom: 20px;
`;

const UploadArea = styled.label`
  display: block;
  border: 2px dashed #80deea;
  border-radius: 10px;
  padding: 20px;
  cursor: pointer;
  transition: border-color 0.3s;
  &:hover {
    border-color: #26a69a;
  }
`;

const Input = styled.input`
  display: none;
`;

const Preview = styled.img`
  max-width: 100%;
  height: auto;
  border-radius: 10px;
  margin: 20px 0;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
`;

const Button = styled(motion.button)`
  background: #26a69a;
  color: white;
  padding: 12px 30px;
  border: none;
  border-radius: 25px;
  font-size: 1.1em;
  cursor: pointer;
  transition: background 0.3s;
  &:hover {
    background: #1a3c34;
  }
  &:disabled {
    background: #b0bec5;
    cursor: not-allowed;
  }
`;

const Result = styled(motion.p)`
  font-size: 1.3em;
  color: #1a3c34;
  margin-top: 20px;
  font-weight: 500;
`;

function App() {
  const [file, setFile] = useState(null);
  const [prediction, setPrediction] = useState('');
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setPrediction('');
      toast.info('Image selected! Click Predict to classify.');
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      toast.error('Please upload an image first!');
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await axios.post('http://localhost:5000/predict', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setPrediction(response.data.prediction);
      toast.success(`Predicted: ${response.data.prediction}`);
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Something went wrong';
      setPrediction(`Error: ${errorMsg}`);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Card
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Title>Fruit Classifier</Title>
        <UploadArea>
          <Input type="file" accept="image/*" onChange={handleFileChange} />
          {preview ? 'Change Image' : 'Upload a Fruit Image'}
        </UploadArea>
        {preview && <Preview src={preview} alt="Uploaded fruit" />}
        <Button
          onClick={handleSubmit}
          disabled={loading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {loading ? 'Predicting...' : 'Predict Fruit'}
        </Button>
        {prediction && (
          <Result
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {prediction}
          </Result>
        )}
      </Card>
      <ToastContainer position="top-right" autoClose={3000} />
    </Container>
  );
}

export default App;