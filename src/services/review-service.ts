import api from '@/lib/api';
import { Review, ApiResponse, PaginatedResponse } from '@/types';

export interface CreateReviewData {
    product: string;
    rating: number;
    title: string;
    comment: string;
    pros?: string[];
    cons?: string[];
    order?: string;
}

export interface ReviewListResponse {
    reviews: Review[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        pages: number;
    };
    summary?: {
        average: number;
        count: number;
        distribution: { [key: number]: number };
    };
}

export const reviewService = {
    /**
     * Get reviews for a product
     */
    async getProductReviews(productId: string, page = 1, limit = 10): Promise<ReviewListResponse> {
        const response = await api.get<PaginatedResponse<Review> & { summary?: ReviewListResponse['summary'] }>(
            `/reviews/product/${productId}?page=${page}&limit=${limit}`
        );
        return {
            reviews: response.data.data,
            pagination: response.data.pagination,
            summary: response.data.summary,
        };
    },

    /**
     * Create a new review
     */
    async createReview(data: CreateReviewData): Promise<Review> {
        const response = await api.post<ApiResponse<{ review: Review }>>('/reviews', data);
        return response.data.data!.review;
    },

    /**
     * Mark review as helpful
     */
    async markHelpful(reviewId: string): Promise<void> {
        await api.post(`/reviews/${reviewId}/helpful`);
    },
};

export default reviewService;
