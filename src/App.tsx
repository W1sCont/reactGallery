import { useState, useEffect } from 'react';
import type { Gallery } from './types';
import { ShowGallery } from './components/ShowGallery';

function App() {
  const [dataGallery, setDataGallery] = useState<Gallery[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const InitGallery = async () => {
      try{
        const result = await fetch("/galleryData.json");
        if (!result.ok) throw new Error("Error");

        const data: Gallery[] = await result.json();
        setDataGallery(data);
      }catch (err){
        setError(String(err));
      }finally{
        setLoading(false);
      }
    }

    InitGallery();
  }, []);

  return (
    <div>
      {loading && <div>У галереї поки немає картин.</div>}
      {error && <div className="error">{error}</div>}
      {dataGallery && <ShowGallery data={dataGallery} />}
    </div>
  )
}

export default App
