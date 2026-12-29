
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';
import Footer from './common/Footer';

function Blogs() {

    const [blogs, setBlogs] = useState([]);
    const [newTitle, setNewTitle] = useState('');
    const [newContent, setNewContent] = useState('');
    const [isAdmin, setIsAdmin] = useState(false);
    const [authLoading, setAuthLoading] = useState(true);

    const ADMIN_UID = "pXv13xuLAngMlB3nMI1mX2j48KE3";

    // Check Firebase authentication
    useEffect(() => {

        window.scrollTo(0, 0);

        const unsubscribe = onAuthStateChanged(auth, (user) => {

            if (user) {

                if (user.uid === "pXv13xuLAngMlB3nMI1mX2j48KE3") {
                    console.log("Admin user logged in");
                    setIsAdmin(true);
                } else {
                    console.log("Regular user logged in");
                    setIsAdmin(false);
                }

            } else {
                console.log("User logged out");
                setIsAdmin(false);
            }

            setAuthLoading(false);

        });

        return () => unsubscribe();

    }, []);

    // Fetch blogs from backend
    const fetchBlogs = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/blogs"
            );

            console.log(res.data);
            setBlogs(res.data);

        } catch (error) {

            console.error("Error fetching blogs:", error);

        }

    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    // Like blog
    const handleLike = async (blog_id) => {

        try {

            const response = await axios.patch(
                `http://localhost:5000/api/blogs/like/${blog_id}`
            );

            if (response.status === 200) {
                fetchBlogs();
            }

        } catch (error) {

            console.error("Error liking blog:", error);

        }

    };

    // Create new blog
    const handleNewBlogSubmit = async (event) => {

        event.preventDefault();

        if (!isAdmin) {
            alert("Only admin can create blogs");
            return;
        }

        try {

            const today = new Date();

            const date = today.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            const likes = 0;

            const res = await axios.post(
                "http://localhost:5000/api/blogs",
                {
                    newTitle,
                    date,
                    newContent,
                    likes
                }
            );

            console.log(res.data);

            setNewTitle('');
            setNewContent('');

            fetchBlogs();

        } catch (error) {

            console.error("Error creating blog:", error);

        }

    };

    return (

        <div className="blog-section py-14">

            <h2 className="text-center text-5xl font-bold mb-14">
                Latest
                <span className='text-orange-400'> Blogs</span> 📚
            </h2>

            {/* Admin Blog Creation Form */}

            {!authLoading && isAdmin && (

                <div
                    className="blog-creation-form mb-8"
                    style={{ width: "80%", margin: "auto" }}
                >

                    <form
                        onSubmit={handleNewBlogSubmit}
                        className="flex flex-col gap-4"
                    >

                        <input
                            type="text"
                            placeholder="Blog Title"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            className="p-2 border rounded"
                            required
                        />

                        <textarea
                            placeholder="Blog Content"
                            value={newContent}
                            onChange={(e) => setNewContent(e.target.value)}
                            className="p-2 border rounded"
                            rows="4"
                            required
                        />

                        <button
                            type="submit"
                            className="bg-orange-400 text-white p-2 rounded hover:bg-orange-600"
                        >
                            Add Blog
                        </button>

                    </form>

                </div>

            )}

            {/* Display Blogs */}

            <div className="blogs-container grid grid-cols-1 md:grid-cols-2 gap-6 container mx-auto px-4">

                {blogs.map((blog) => (

                    <div
                        key={blog._id}
                        className="blog-post mb-8 p-6 bg-white shadow-lg rounded-lg"
                    >

                        <h3 className="blog-title font-semibold text-2xl text-gray-800 mb-3">
                            {blog.newTitle}
                        </h3>

                        <p className="blog-date text-gray-400 text-sm mb-4">
                            {blog.date}
                        </p>

                        <p className="blog-content text-gray-600 mb-4">
                            {blog.newContent}
                        </p>

                        <span
                            className="text-blue-500 cursor-pointer"
                            onClick={() => handleLike(blog._id)}
                        >
                            Like
                        </span>

                        <span className="ml-2">
                            {blog.likes} Likes
                        </span>

                    </div>

                ))}

            </div>

            <Footer />

        </div>

    );

}

export default Blogs;
