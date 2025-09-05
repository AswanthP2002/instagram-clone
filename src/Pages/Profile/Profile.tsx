import CircleCameraIcon from '../../Components/Icons/CircleCameraIcon'
import PlusIcon from '../../Components/Icons/PlusIcons'
import PostIcon from '../../Components/Icons/PostIcon'
import SaveIcon from '../../Components/Icons/SaveIcon'
import SettingsIcon from '../../Components/Icons/SettingsIcon'
import TaggedIcon from '../../Components/Icons/TaggedIcon'
import defaultProfile from '../../assets/defaultprofile.jpg'
export default function ProfilePage(){
    return(
        <div className='!px-45 !pt-12'>
            <div className='!ps-12'>
            <div className='flex gap-25'>
                <div className='profile-image'>
                    <img style={{objectFit:'cover'}} className='w-[140px] h-[140px] rounded-full' src={defaultProfile} alt="" />
                </div>
                <div className='meta-data'>
                    <div className="flex gap-5">
                        <p>aswanth.1s</p>
                        <button className='bg-instagram-gray-900 rounded text-sm font-semibold !px-5 !py-1'>Edit profile</button>
                        <button className='bg-instagram-gray-900 rounded text-sm font-semibold !px-5 !py-1'>View archive</button>
                        <SettingsIcon />
                    </div>
                    <div className='flex gap-10 !mt-8'>
                        <p className='font-semibold'>0 <span className='text-instagram-gray-500'>posts</span></p>
                        <p className='font-semibold'>500 <span className='text-instagram-gray-500'>followers</span></p>
                        <p className='font-semibold'>542 <span className='text-instagram-gray-500'>following</span></p>
                    </div>
                    <div className='!mt-5'>
                        <p className='font-semibold'>Aswanth</p>
                        <p className='text-sm'>Dev | Striving for clarity</p>
                    </div>
                </div>
            </div>
            </div>
            <div className="highlights !ps-8 flex gap-10 !mt-15">
                <div>
                    <div className='w-[90px] h-[90px] bg-instagram-gray-800 !p-1 rounded-full'>
                        <div className="w-full h-full bg-black !p-1 rounded-full">
                            <div className="w-full flex justify-center items-center h-full rounded-full bg-instagram-gray-950">
                                <PlusIcon />
                            </div>
                        </div>
                    </div>
                    <p className='text-center'>New</p>
                </div>
            </div>
            <div className="border-b border-gray-500 !mt-15 flex justify-center gap-40">
                <div className='!p-2 border-b'><PostIcon /></div>
                <div className='!p-2'><SaveIcon /></div>
                <div className='!p-2'><TaggedIcon /></div>
            </div>
            <div className="flex flex-col !py-17 gap-4 items-center">
                <CircleCameraIcon />
                <p className='font-bold text-4xl'>Share Photos</p>
                <p className='text-sm'>When you share photos, they will appear on your profile</p>
                <p className='text-blue-400 font-semibold'>Share your first photo</p>
            </div>
        </div>
    )
}