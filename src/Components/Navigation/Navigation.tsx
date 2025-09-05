import CreateIcon from "../Icons/CreateIcon";
import ExploreIcon from "../Icons/ExploreIcon";
import HamburgerIcon from "../Icons/HamburgerIcon";
import HeartIcon from "../Icons/HeartIcon";
import HomeIcon from "../Icons/HomeIcon";
import InstagramLogo from "../Icons/InstagramLogo";
import MessageIcon from "../Icons/MessageIcon";
import ReelsIcon from "../Icons/ReelsIcon";
import SearchIcon from "../Icons/SearchIcon";

export default function Navigation() {
    return (
        <div className="border-r border-gray-500 w-[240px] h-screen">
            <div className="!px-7 h-full !py-10 flex flex-col justify-between">
                <div>
                    <InstagramLogo />
                <div className="!mt-10 flex flex-col gap-8">
                    <div className="flex gap-2"><HomeIcon /> <span className="!ms-1">Home</span></div>
                    <div className="flex gap-2"><SearchIcon /> <span className="!ms-1">Search</span></div>
                    <div className="flex gap-2"><ExploreIcon /> <span className="!ms-1">Explore</span></div>
                    <div className="flex gap-2"><ReelsIcon /> <span className="!ms-1">Reels</span></div>
                    <div className="flex gap-2"><MessageIcon /> <span className="!ms-1">Messages</span></div>
                    <div className="flex gap-2"><HeartIcon /> <span className="!ms-1">Notifications</span></div>
                    <div className="flex gap-2"><CreateIcon /> <span className="!ms-1">Create</span></div>
                    <div className="flex gap-2"><ExploreIcon /> <span className="!ms-1">Profile</span></div>
                </div>
                </div>
                <div className="flex flex-col gap-7">
                    <div className="flex gap-2"><HamburgerIcon /> <span>More</span></div>
                    <div className="flex gap-2"><ExploreIcon /> <span>Also from Meta</span></div>
                </div>
            </div>
        </div>
    )
}