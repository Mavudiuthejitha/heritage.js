import mongoose from 'mongoose';
const MonumentSchema = new mongoose.Schema({
    name: String,
    state: String,
    country: String,
    location: String,
    description: String,
    short: String,
    image: String,
    images: [String],
    videoId: String,
    createdAt: { type: Date, default: Date.now }
});
export default mongoose.models.Monument || mongoose.model('Monument', MonumentSchema);
