import mongoose from "mongoose";

const TourSchema = new mongoose.Schema({
    name: String,
    location: String,
    description: String,
    thumbnail: String,
    image360: String,
    embedUrl: String,
    wikiExtract: String,
    tags: [String],
    createdAt: {
        type: Date,
        default: Date.now
    },
});

export default mongoose.models.Tour || mongoose.model("Tour", TourSchema);
