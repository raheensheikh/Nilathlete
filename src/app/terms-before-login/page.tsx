"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { MdOutlineKeyboardBackspace } from "react-icons/md";

const TermsAndConditions = () => {
    const [isOpen, setIsOpen] = useState(true);
    const router = useRouter();

    const handleBack = () => {
        router.push('/auth/preLogin');
    };
    return (
        <>
            <div className="min-h-screen flex flex-col justify-center items-center bg-cover bg-White text-white relative">
                <div className="bg-gray-200 rounded-lg w-full max-w-7xl min-h-[500px] shadow-lg p-6 relative">
                    <div className="relative flex items-center justify-center">
                        <button onClick={handleBack} className="absolute left-0">
                            <MdOutlineKeyboardBackspace color="black" fontSize={'20px'} />
                        </button>
                        <h2 className="text-2xl font-bold font-Jost text-black mb-4">
                            Terms & Conditions
                        </h2>
                    </div>


                    <div className="min-h-[500px] overflow-y-auto font-Jost text-black space-y-4">
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris consectetur nisl sapien, in consectetur turpis posuere in. Vestibulum arcu metus, vestibulum in egestas quis, facilisis vel nisl. Curabitur aliquam felis et ullamcorper ultrices. Mauris iaculis sapien fermentum eros finibus, id interdum nulla scelerisque. Nulla lacinia volutpat consectetur. Nunc hendrerit odio at felis porttitor, vel ornare erat elementum. Aliquam nec massa neque.</p>

                        <p>Donec dignissim libero ac metus maximus, a accumsan diam bibendum. Nullam vitae urna ultricies, commodo tellus eu, tempor leo. Pellentesque lorem augue, viverra et eleifend eget, volutpat vitae mi. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Suspendisse potenti. Donec non feugiat mi, vestibulum tincidunt ex.</p>

                        <p>Proin nec leo viverra, sollicitudin felis in, luctus dui. Nullam erat nisl, tempor at est id, consequat fringilla velit. Sed id nunc ligula. Suspendisse at massa consectetur, efficitur dui vel, eleifend libero. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis congue velit in nulla posuere sagittis ac ut ipsum. Mauris dignissim ullamcorper erat vel placerat. Curabitur id molestie arcu, non porta magna.</p>

                        <p>Aenean ullamcorper, turpis vel vehicula porta, ex lacus faucibus risus, non pellentesque tortor turpis vulputate nunc. Curabitur porta congue purus, vel fringilla libero tincidunt a. Aenean faucibus ut magna in iaculis. Fusce accumsan diam lectus, eleifend tincidunt enim semper a. Etiam feugiat lobortis lorem. Fusce volutpat elementum pretium. In semper ac purus consectetur vestibulum. Aenean elementum sapien at metus finibus, vel placerat erat dignissim. Proin id orci ac nulla sagittis hendrerit in nec ligula.</p>

                        <p>Nunc in rhoncus sem, at mollis metus. Etiam laoreet, nisl at sagittis tincidunt, ex diam malesuada turpis, a bibendum leo sem id orci.</p>

                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam nisi laboriosam molestiae vero itaque, iusto quisquam labore minima facere modi, eligendi ut doloremque dolores officia debitis sunt consequatur dolorem id.</p>

                        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Optio qui architecto dolorum tempora doloremque adipisci perspiciatis, porro vero fugiat, voluptas deserunt repellendus itaque est neque aperiam veritatis necessitatibus odit blanditiis!</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TermsAndConditions;
