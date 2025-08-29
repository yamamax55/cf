import React, { useState } from 'react';
import { CoffeeRecommendation } from '../types';

interface OnlinePurchaseProps {
  coffee: CoffeeRecommendation;
}

const PurchaseForm: React.FC<{
  selectedForm: string;
  onFormChange: (form: string) => void;
}> = ({ selectedForm, onFormChange }) => {
  const forms = [
    { id: 'beans', label: '豆のまま' },
    { id: 'ground', label: '粉（中挽き）' },
    { id: 'drip', label: 'ドリップバッグ' }
  ];
  
  return (
    <div className="purchase-form-group">
      <label className="form-label">購入形態を選択：</label>
      <div className="form-options">
        {forms.map(form => (
          <label key={form.id} className="radio-option">
            <input
              type="radio"
              name="purchaseForm"
              value={form.id}
              checked={selectedForm === form.id}
              onChange={(e) => onFormChange(e.target.value)}
            />
            <span className="radio-label">{form.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

const SearchActions: React.FC<{
  coffee: CoffeeRecommendation;
  form: string;
}> = ({ coffee, form }) => {
  const getSearchUrl = (platform: 'amazon' | 'rakuten' | 'yahoo') => {
    const formText = {
      beans: '豆のまま',
      ground: '粉 中挽き',
      drip: 'ドリップバッグ'
    };
    
    const query = `${coffee.name} ${coffee.origin || ''} ${formText[form as keyof typeof formText]}`;
    const encodedQuery = encodeURIComponent(query);
    
    const urls = {
      amazon: `https://www.amazon.co.jp/s?k=${encodedQuery}&i=food-beverage`,
      rakuten: `https://search.rakuten.co.jp/search/mall/${encodedQuery}`,
      yahoo: `https://shopping.yahoo.co.jp/search?p=${encodedQuery}`
    };
    
    return urls[platform];
  };
  
  const handleSearch = (platform: 'amazon' | 'rakuten' | 'yahoo') => {
    try {
      const newWindow = window.open(getSearchUrl(platform), '_blank');
      if (!newWindow) {
        alert('ポップアップがブロックされました。ブラウザの設定を確認してください。');
      }
    } catch (error) {
      console.error('検索エラー:', error);
      alert('検索に失敗しました。もう一度お試しください。');
    }
  };
  
  return (
    <div className="search-actions">
      <p className="search-query">
        検索ワード: {coffee.name} {coffee.origin} {
          form === 'beans' ? '豆のまま' :
          form === 'ground' ? '粉' :
          'ドリップバッグ'
        }
      </p>
      
      <div className="action-buttons">
        <button 
          className="primary-button"
          onClick={() => handleSearch('amazon')}
        >
          Amazonで検索する
        </button>
        
        <button 
          className="secondary-button"
          onClick={() => handleSearch('rakuten')}
        >
          楽天市場で検索する
        </button>
        
        <button 
          className="secondary-button"
          onClick={() => handleSearch('yahoo')}
        >
          Yahoo!で検索する
        </button>
      </div>
    </div>
  );
};

const PurchaseNotes: React.FC = () => {
  return (
    <div className="purchase-notes">
      <p className="note">※ 価格・在庫状況は各サイトでご確認ください</p>
      <p className="note">※ 商品の品質や配送については販売元にお問い合わせください</p>
    </div>
  );
};

export const AmazonSearchButton: React.FC<OnlinePurchaseProps> = ({ coffee }) => {
  const [selectedForm, setSelectedForm] = useState('beans');
  
  return (
    <div className="online-purchase-section">
      <h3 className="section-title">オンライン購入</h3>
      <p className="section-description">
        「{coffee.name}」を購入できるサイトで検索します
      </p>
      
      <PurchaseForm 
        selectedForm={selectedForm}
        onFormChange={setSelectedForm}
      />
      
      <SearchActions
        coffee={coffee}
        form={selectedForm}
      />
      
      <PurchaseNotes />
    </div>
  );
};