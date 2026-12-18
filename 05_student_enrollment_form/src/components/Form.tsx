import React, { useState } from "react";
import StudentForm from "../assets/Student-form.jpg";
import axios from "axios";
const Form: React.FC = () => {
  // States
  const [studentName, setStudentName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [city, setCity] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [subject, setSubject] = useState("");
  const [qualification, setQualification] = useState("");
  const [learningMode, setLearningMode] = useState("");
  const [address, setAddress] = useState("");

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const studentData = {
      studentName,
      fatherName,
      phone,
      email,
      gender,
      city,
      studentClass,
      subject,
      qualification,
      learningMode,
      address,
    };

    try {
      const respnse = await axios.post(
        "https://my-automation45hgoe.app.n8n.cloud/webhook/Student-Registration-Form",
        studentData,
      );
      alert("Student Registration is successfully compeleted");

      // Empty all form fields
      setStudentName("");
      setFatherName("");
      setPhone("");
      setEmail("");
      setGender("");
      setCity("");
      setStudentClass("");
      setSubject("");
      setQualification("");
      setLearningMode("");
      setAddress("");
    } catch (error) {
      console.log(error);
    }

    // Send studentData to backend/database here
  };

  return (
    <div
      style={{
        backgroundImage: `url(${StudentForm})`,
      }}
      className="min-h-screen w-full flex items-center justify-center p-4 bg-cover bg-center bg-no-repeat relative before:content-[''] before:absolute before:inset-0 before:pointer-events-none before:bg-black/30"
    >
      <div className="relative z-10 w-full">
        <div className="w-full max-w-4xl mx-auto backdrop-blur-md shadow-2xl rounded-2xl p-5 sm:p-8 bg-transparent">
          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-lg">
              Student Registration Form
            </h1>

            <p className="text-white mt-2 text-sm sm:text-base">
              Register now to start your learning journey with us!
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {/* Student Name */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Student Name *
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter student name"
                required
                className="w-full bg-white/30 placeholder:text-white/80 text-white border border-white/50 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>

            {/* Father Name */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Father Name *
              </label>
              <input
                type="text"
                value={fatherName}
                onChange={(e) => setFatherName(e.target.value)}
                placeholder="Enter father name"
                required
                className="w-full bg-white/30 placeholder:text-white/80 text-white border border-white/50 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="03XXXXXXXXX"
                required
                className="w-full bg-white/30 placeholder:text-white/80 text-white border border-white/50 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@gmail.com"
                className="w-full bg-white/30 placeholder:text-white/80 text-white border border-white/50 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Gender *
              </label>
              <select
                required
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full bg-white/30 text-white border border-white/50 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-300"
              >
                <option value="" disabled className="text-gray-900">
                  Select Gender
                </option>
                <option className="text-gray-900">Male</option>
                <option className="text-gray-900">Female</option>
                <option className="text-gray-900">Other</option>
              </select>
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                City *
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter your city"
                required
                className="w-full bg-white/30 placeholder:text-white/80 text-white border border-white/50 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>

            {/* Class */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Class / Grade *
              </label>
              <select
                required
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="w-full bg-white/30 text-white border border-white/50 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-300"
              >
                <option value="" disabled className="text-gray-900">
                  Select Class
                </option>
                <option className="text-gray-900">Class 1-5</option>
                <option className="text-gray-900">Class 6-8</option>
                <option className="text-gray-900">Class 9-10</option>
                <option className="text-gray-900">Intermediate</option>
                <option className="text-gray-900">Bachelor</option>
                <option className="text-gray-900">Other</option>
              </select>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Select Subject *
              </label>
              <select
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-white/30 text-white border border-white/50 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-300"
              >
                <option value="" disabled className="text-gray-900">
                  Select Subject
                </option>
                <option className="text-gray-900">Mathematics</option>
                <option className="text-gray-900">Physics</option>
                <option className="text-gray-900">Chemistry</option>
                <option className="text-gray-900">Biology</option>
                <option className="text-gray-900">Computer Science</option>
                <option className="text-gray-900">English</option>
                <option className="text-gray-900">Urdu</option>
                <option className="text-gray-900">Other</option>
              </select>
            </div>

            {/* Qualification */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Previous Qualification
              </label>
              <input
                type="text"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                placeholder="e.g. Matric, Intermediate"
                className="w-full bg-white/30 placeholder:text-white/80 text-white border border-white/50 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-300"
              />
            </div>

            {/* Learning Mode */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Learning Mode *
              </label>
              <select
                required
                value={learningMode}
                onChange={(e) => setLearningMode(e.target.value)}
                className="w-full bg-white/30 text-white border border-white/50 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-300"
              >
                <option value="" disabled className="text-gray-900">
                  Select Learning Mode
                </option>
                <option className="text-gray-900">Live Online Classes</option>
                <option className="text-gray-900">Recorded Classes</option>
                <option className="text-gray-900">Both</option>
              </select>
            </div>

            {/* Address */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-white mb-2">
                Complete Address
              </label>
              <textarea
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your complete address"
                className="w-full bg-white/30 placeholder:text-white/80 text-white border border-white/50 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-300 resize-none"
              />
            </div>

            {/* Submit */}
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full bg-green-800/90 hover:bg-green-950 text-white font-bold py-3 rounded-lg transition duration-300 shadow-lg"
              >
                Register Now
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Form;
