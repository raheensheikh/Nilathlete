"use client";
import { useState } from "react";
import { FaStar } from "react-icons/fa";
import GlobalBtn from "./GlobalBtn";

const FeedbackForm = () => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [review, setReview] = useState("");

    const handleSubmit = () => {
        console.log("Feedback Submitted:", { rating, review });

    };

    return (
        <div className="flex flex-col items-center">
            <h2 className="text-2xl font-Jost font-bold text-black text-center">Feedback</h2>
            <p className="text-lg font-Jost text-black text-center mt-1">Please rate and write a review</p>

            <div className="flex gap-2 mt-5 mb-6">
                {[...Array(5)].map((_, index) => {
                    const starValue = index + 1;
                    return (
                        <FaStar
                            key={index}
                            className={`cursor-pointer transition ${starValue <= (hover || rating) ? "text-orange-500" : "text-gray-400"
                                }`}
                            size={44}
                            onMouseEnter={() => setHover(starValue)}
                            onMouseLeave={() => setHover(0)}
                            onClick={() => setRating(starValue)}
                        />
                    );
                })}
            </div>

            <textarea
                className="w-full mt-4 p-3 border font-Jost font-medium rounded-2xl bg-white text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FF5600]"
                placeholder="Share your own experience"
                value={review}
                onChange={(e) => setReview(e.target.value)}
                rows={8}
            />

            <div className="mt-4 w-full">
                <GlobalBtn text="Submit" fullWidth textColor="white" className="bg-[#FF5600]" onClick={handleSubmit} />
            </div>
        </div>
    );
};

export default FeedbackForm;
