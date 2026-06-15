import { useState } from 'react';
import { Modal } from './Modal';
import { Star } from 'lucide-react';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (review: ReviewData) => void;
  itemName: string;
  language: 'en' | 'ur';
}

export interface ReviewData {
  rating: number;
  title: string;
  comment: string;
}

export function ReviewModal({ isOpen, onClose, onSubmit, itemName, language }: ReviewModalProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');

  const t = {
    title: language === 'en' ? `Review ${itemName}` : `${itemName} کا جائزہ`,
    rating: language === 'en' ? 'Rating' : 'درجہ بندی',
    reviewTitle: language === 'en' ? 'Review Title' : 'جائزہ کا عنوان',
    reviewComment: language === 'en' ? 'Your Review' : 'آپ کا جائزہ',
    cancel: language === 'en' ? 'Cancel' : 'منسوخ کریں',
    submit: language === 'en' ? 'Submit Review' : 'جائزہ جمع کریں',
    selectRating: language === 'en' ? 'Select a rating' : 'درجہ بندی منتخب کریں',
    titlePlaceholder: language === 'en' ? 'Summarize your experience' : 'اپنے تجربے کا خلاصہ کریں',
    commentPlaceholder: language === 'en' ? 'Tell us about your experience...' : 'ہمیں اپنے تجربے کے بارے میں بتائیں...'
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      alert(t.selectRating);
      return;
    }
    onSubmit({ rating, title, comment });
    // Reset form
    setRating(0);
    setTitle('');
    setComment('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t.title} maxWidth="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Star Rating */}
        <div>
          <label className="block text-sm mb-3">{t.rating}</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="p-1 transition-transform hover:scale-110"
              >
                <Star
                  className={`w-10 h-10 ${
                    star <= (hoveredRating || rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              </button>
            ))}
          </div>
          {rating > 0 && (
            <p className="text-sm text-gray-600 mt-2">
              {rating === 1 && (language === 'en' ? 'Poor' : 'خراب')}
              {rating === 2 && (language === 'en' ? 'Fair' : 'ٹھیک ٹھاک')}
              {rating === 3 && (language === 'en' ? 'Good' : 'اچھا')}
              {rating === 4 && (language === 'en' ? 'Very Good' : 'بہت اچھا')}
              {rating === 5 && (language === 'en' ? 'Excellent' : 'بہترین')}
            </p>
          )}
        </div>

        {/* Review Title */}
        <div>
          <label className="block text-sm mb-2">{t.reviewTitle}</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            placeholder={t.titlePlaceholder}
          />
        </div>

        {/* Review Comment */}
        <div>
          <label className="block text-sm mb-2">{t.reviewComment}</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            placeholder={t.commentPlaceholder}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            className="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            {t.submit}
          </button>
        </div>
      </form>
    </Modal>
  );
}
