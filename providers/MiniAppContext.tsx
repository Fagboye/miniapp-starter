'use client';
import { sdk } from '@farcaster/miniapp-sdk'
import { miniappcontext } from '@/types/miniappcontext';


import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';


interface MiniAppProviderProps {
    children: ReactNode;
}

const MiniAppContext = createContext<miniappcontext | undefined>(undefined)


export const useMiniAppContext = (): miniappcontext | undefined => {
    const context = useContext(MiniAppContext);
    return context;
};

export const MiniAppProvider = ({children}: MiniAppProviderProps) => {
    const [appContext, setAppContext] = useState<miniappcontext | undefined>(undefined);

    useEffect(() => {
        const initContext = async () => {
            try {
                const ctx = await sdk.context;
                
                if (ctx) {
                    console.log(ctx)
                    setAppContext({ user: ctx.user, location: ctx.location, client: ctx.client, features: ctx.features });
                } else {
                    setAppContext(undefined);
                    console.error('MiniAppProvider: sdk.context did not contain user', { ctx });
                }
            } catch (error) {
                setAppContext(undefined);
                console.error('MiniAppProvider: Failed to initialize context', { error });
            }

            await sdk.actions.ready();
        };
        initContext();
    }, []);

    return (
        <MiniAppContext.Provider value={appContext}>
            {children}
        </MiniAppContext.Provider>
    );
}
