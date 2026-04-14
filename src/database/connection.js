import mongoose, { connect } from 'mongoose';

const connectDB = async(mongoUri) => {
    if(!mongoUri){
        throw new Error('MONGO_URI_ is requerid');
    }

    mongoose.set('strictQuery', true);
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB')
};

export default connectDB;

