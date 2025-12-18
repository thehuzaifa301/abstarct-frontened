import React, { useState, useEffect } from 'react';
import Achivement from './Achivement.jsx';
import axios from 'axios';
import Order from './Order.jsx';
import Upload from './Upload.jsx';

const Portfolio = ({ login }) => {
  const [portfolioData, setPortfolioData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await axios.get(
          "https://abstarct-backened.vercel.app/api/getimage"
        );
        setPortfolioData(res.data.data);
      } catch (error) {
        alert(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchdata();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://abstarct-backened.vercel.app/api/image/${id}`
      );
      setPortfolioData(prev =>
        prev.filter(image => image._id !== id)
      );
    } catch (error) {
      console.error('Error deleting image:', error.message);
      alert("Failed to delete image");
    }
  };

  return (
    <div className="bg-black h-full">
      <Achivement name="Portfolio" />

      {login && <Upload />}

      {loading ? (
        <div className="text-2xl font-bold w-full flex text-blue-400 justify-center">
          LOADING....
        </div>
      ) : (
        <div className="w-full bg-gradient-to-b via-blue-400  p-5 flex flex-wrap justify-center gap-5">
          {portfolioData.map((item) => (
            <div
              key={item._id}
              className="w-60 border-2 rounded-2xl m-5 p-2 border-blue-400"
            >
              <img
                src={item.url}
                alt="image"
                className="w-full h-40 object-cover"
              />

              <h1 className="bg-blue-400 my-2 rounded-2xl text-center font-bold">
                {item.description}
              </h1>

              {login && (
                <button
                  className="bg-red-500 w-full rounded-2xl text-white"
                  onClick={() => handleDelete(item._id)}
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <Achivement name="For Order" />
      <Order />
    </div>
  );
};

export default Portfolio;
