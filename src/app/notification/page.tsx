import Layout from "@/components/Layout";
import Image from "next/image";

const notifications = Array(8).fill({
    name: "John Doe",
    message: "Event Request Is Accepted",
    description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry simply dummy simply.",
    time: "5:45 PM",
    image: "/images/user-pfp.png",
    unreadCount: 1
});

const Notification = () => {
    return (
        <Layout>
        <div className="bg-white p-6 rounded-lg shadow-md border col-span-1">
            <h2 className="text-2xl font-bold mb-4">Notification</h2>
            {notifications.map((notification, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b last:border-none">
                    <div className="flex items-center">
                        <Image src={notification.image} alt="User" width={40} height={40} className="rounded-full" />
                        <div className="ml-3">
                            <p className="font-bold">{notification.message}</p>
                            <p className="text-sm text-gray-500">{notification.description}</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center space-x-2">
                    <span className="text-white font-bold text-sm bg-blue-500 h-6 w-6 flex items-center justify-center rounded-full">
                    {notification.unreadCount}</span>
                        <span className="text-gray-400 text-xs mt-2">{notification.time}</span>
                    </div>
                </div>
            ))}
        </div>
        </Layout>
    );
};

export default Notification;
