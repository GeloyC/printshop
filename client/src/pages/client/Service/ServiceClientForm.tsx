import { useEffect, useState, useCallback, useRef } from "react";
import { useParams, useBlocker, useNavigate } from "react-router-dom";
import type { BlockerFunction } from 'react-router-dom';

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useAddToCart } from "../../../hooks/cart.hooks";

import DisplayFiles from "./DisplayFiles"
import ModalWrapper from "../../../components/wrapper/ModalWrapper";
import ConfigurationSetupModal from "../../../components/modal/client/ConfigurationSetupModal";
import Toast from "../../../components/ui/Toast";

import type { fileItem } from "../../../types/file.type";
import RedirectAlert from "../../../components/ui/RedirectAlert";
import type { Configuration, ServiceType } from "../../../types/service/service.type";
import { useUserContext } from "../../../context/userContext";
import TopLoadingBar from "../../../components/ui/TopLoadingBar";
import { useLoginContext } from "../../../context/loginContext";


type fileRequirement = {
    extension: string
}

type fileConfigType = {
    id: string,
    configuration: Configuration[],
    slug: string
}

type ServiceClientFormProp = {
    service: ServiceType
    configurations: fileConfigType
}

function ServiceClientForm ({ service, configurations }: ServiceClientFormProp) {

    const { user } = useUserContext(); 
    const { handleOpenLogin } = useLoginContext();

    const { slug } = useParams();   
    const navigate = useNavigate();

    const [selectedFile, setSelectedFile] = useState<fileItem | null>(null);
    const [isAddingToCart, setIsAddingToCart] = useState<boolean>(false);
    const isProceedingToCartRef = useRef<boolean>(false);
    const [files, setFiles] = useState<fileItem[]>([]);
    const [error, setError] = useState<string>('');

    const [fileSetupModalOpen, setFileSetupModalOpen] = useState<boolean>(false);

    const requiredFiles = service?.file_requirements.map(
        (req: { extension: string }) => req.extension
    ) ?? [];

    const currentServiceFiles = files.filter(file => file.slug === slug);
    const hasCurrentServiceFiles = currentServiceFiles.length > 0;
    const allFilesConfigured =
        hasCurrentServiceFiles &&
        currentServiceFiles.every(file => (file.configuration?.length ?? 0) > 0);

    const shouldBlockNavigation = useCallback<BlockerFunction>(
        ({ currentLocation, nextLocation }) => {
            if (isProceedingToCartRef.current || isAddingToCart) {
                return false;
            }

            if (
                !currentLocation.pathname.startsWith('/service/') ||
                currentLocation.pathname === nextLocation.pathname ||
                !hasCurrentServiceFiles
            ) {
                return false;
            }

            // If all files are configured, only allow navigating to /cart
            if (allFilesConfigured) {
                return nextLocation.pathname !== '/cart';
            }

            // Otherwise, files exist and at least one is unconfigured -> block
            return true;
        },
        [hasCurrentServiceFiles, allFilesConfigured, isAddingToCart]
    );

    const blocker = useBlocker(shouldBlockNavigation);

    const proceedToCheckOut = () => {
        isProceedingToCartRef.current = true;
        setIsAddingToCart(true);
        setFiles([]);
        navigate('/cart');
    };


    const cartFormData = new FormData();
    const { 
        mutate: handleAddToCart, 
        isPending:AddToCartPending 
    } = useAddToCart(
        user, 
        cartFormData,
        files,
        proceedToCheckOut,
        handleOpenLogin
    );

    


    return (
        <>
            <TopLoadingBar isLoading={AddToCartPending} />
            <div className={`grid grid-cols-[6fr_3fr] w-full gap-[1rem] px-[6rem]`}>
                <DisplayFiles 
                    setSelectedFile={setSelectedFile}
                    selectedFile={selectedFile}
                    requiredFiles={requiredFiles}
                    setFiles={setFiles}
                    files={files}
                    setError={setError}
                    slug={String(slug)}
                    handleAddToCart={handleAddToCart}
                    AddToCartPending={AddToCartPending}
                />
            
                {service  &&  (
                    <ConfigurationSetupModal 
                        key={selectedFile?.id ?? 'no file selected'}
                        service={service}
                        selectedFile={selectedFile}
                        setFiles={setFiles}
                        setSelectedFile={setSelectedFile}
                        closeModal={()=>setFileSetupModalOpen(false)}
                        configurations={configurations}
                    />
                )} 

                {error && <Toast message={error} />}
            </div>

            <div className="flex flex-col items-center justify-center px-[6rem] mt-[2rem]">
                How it works section
            </div>


            {blocker.state === 'blocked' &&  (
                <ModalWrapper>
                    <RedirectAlert 
                        stayPage={() => blocker.reset()}
                        leavePage={() =>  {
                            isProceedingToCartRef.current = false;
                            setIsAddingToCart(false);
                            setFiles(prev => prev.filter(file => file.slug !== slug));
                            setSelectedFile(null);
                            blocker.proceed()
                        }}
                    />
                </ModalWrapper>
            )}
        </>
    )
}

export default ServiceClientForm;