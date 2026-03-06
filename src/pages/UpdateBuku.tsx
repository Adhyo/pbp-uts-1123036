import { useEffect, useState} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DetailBukuu from '../components/DetailBukuu';
import type { Buku } from '../types';

export default function UpdateBuku() {
    return (
        <div style={{ padding: '20px' }}>
          <h1>Update Buku</h1>  
          {/* <button onClick={() => navigate('/')} style={{ marginBottom: '20px', padding: '10px 20px', cursor: 'pointer' }}>
            Update
          </button> */}
        </div>
      );
}