require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Department = require('../models/Department');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Department.deleteMany({});
    await Doctor.deleteMany({});
    await Patient.deleteMany({});
    await Appointment.deleteMany({});

    const admin = await User.create({
      username: 'admin',
      password: 'admin123',
      role: 'admin',
      name: 'Admin User'
    });

    const receptionist = await User.create({
      username: 'receptionist',
      password: 'recep123',
      role: 'receptionist',
      name: 'Receptionist User'
    });

    const departments = await Department.insertMany([
      { name: 'Cardiology', description: 'Heart care', isOpen: true, maxQueueSize: 30 },
      { name: 'Orthopedics', description: 'Bone and joint care', isOpen: true, maxQueueSize: 40 },
      { name: 'Pediatrics', description: 'Child care', isOpen: true, maxQueueSize: 50 },
      { name: 'General Medicine', description: 'General consultation', isOpen: true, maxQueueSize: 60 }
    ]);

    const doctors = await Doctor.insertMany([
      // Cardiology Department - 3 doctors for 3 counters
      { name: 'Dr. Sarah Johnson', specialization: 'Interventional Cardiologist', department: departments[0]._id, isAvailable: true },
      { name: 'Dr. Michael Rodriguez', specialization: 'Cardiac Surgeon', department: departments[0]._id, isAvailable: true },
      { name: 'Dr. Jennifer Lee', specialization: 'Electrophysiologist', department: departments[0]._id, isAvailable: true },
      
      // Orthopedics Department - 3 doctors for 3 counters
      { name: 'Dr. Michael Chen', specialization: 'Orthopedic Surgeon', department: departments[1]._id, isAvailable: true },
      { name: 'Dr. David Thompson', specialization: 'Sports Medicine Specialist', department: departments[1]._id, isAvailable: true },
      { name: 'Dr. Lisa Wang', specialization: 'Joint Replacement Surgeon', department: departments[1]._id, isAvailable: true },
      
      // Pediatrics Department - 3 doctors for 3 counters
      { name: 'Dr. Emily Davis', specialization: 'General Pediatrician', department: departments[2]._id, isAvailable: true },
      { name: 'Dr. James Miller', specialization: 'Pediatric Cardiologist', department: departments[2]._id, isAvailable: true },
      { name: 'Dr. Anna Garcia', specialization: 'Pediatric Neurologist', department: departments[2]._id, isAvailable: true },
      
      // General Medicine Department - 3 doctors for 3 counters
      { name: 'Dr. Robert Wilson', specialization: 'Internal Medicine', department: departments[3]._id, isAvailable: true },
      { name: 'Dr. Maria Santos', specialization: 'Family Medicine', department: departments[3]._id, isAvailable: true },
      { name: 'Dr. Kevin Brown', specialization: 'General Physician', department: departments[3]._id, isAvailable: true }
    ]);

    // Create sample patients
    const patients = await Patient.insertMany([
      { name: 'John Smith', phone: '555-0101', email: 'john@email.com', age: 45, gender: 'Male' },
      { name: 'Mary Johnson', phone: '555-0102', email: 'mary@email.com', age: 38, gender: 'Female' },
      { name: 'David Wilson', phone: '555-0103', email: 'david@email.com', age: 52, gender: 'Male' },
      { name: 'Sarah Davis', phone: '555-0104', email: 'sarah@email.com', age: 29, gender: 'Female' },
      { name: 'Mike Brown', phone: '555-0105', email: 'mike@email.com', age: 41, gender: 'Male' }
    ]);

    // Create sample appointments for today
    const today = new Date();
    await Appointment.insertMany([
      // Cardiology appointments
      { patient: patients[0]._id, doctor: doctors[0]._id, department: departments[0]._id, appointmentDate: today, timeSlot: '09:00 AM', status: 'scheduled' },
      { patient: patients[1]._id, doctor: doctors[1]._id, department: departments[0]._id, appointmentDate: today, timeSlot: '10:30 AM', status: 'scheduled' },
      
      // Orthopedics appointments
      { patient: patients[2]._id, doctor: doctors[3]._id, department: departments[1]._id, appointmentDate: today, timeSlot: '11:00 AM', status: 'scheduled' },
      
      // Pediatrics appointments
      { patient: patients[3]._id, doctor: doctors[6]._id, department: departments[2]._id, appointmentDate: today, timeSlot: '02:00 PM', status: 'scheduled' },
      
      // General Medicine appointments
      { patient: patients[4]._id, doctor: doctors[9]._id, department: departments[3]._id, appointmentDate: today, timeSlot: '03:30 PM', status: 'scheduled' }
    ]);

    console.log('✅ Seed data created successfully');
    console.log('Admin: admin / admin123');
    console.log('Receptionist: receptionist / recep123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seed();
