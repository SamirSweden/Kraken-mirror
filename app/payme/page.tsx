import PaymeNavbar from "@/app/components/shared/header/PaymeNavbar";
import BannerPayme from "@/app/components/shared/banners/BannerPayme";
import InstallApps from "@/app/components/shared/banners/InstallApps";
import BannerPayment from "@/app/components/shared/banners/BannerPayment";
import PostCard from "../components/UI/PostCard";


const PaymePage = () => {
    return <>
        <div className={'bg-white min-h-screen'}>
            <PaymeNavbar />
            <BannerPayme />
            <InstallApps />
            <BannerPayment />
            <PostCard />
        </div>
    </>
}

export default PaymePage

