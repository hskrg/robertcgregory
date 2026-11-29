import * as react_jsx_runtime from 'react/jsx-runtime';

type SignInBrandFace = {
    name: string;
    logoUrl?: string;
    accent: string;
    ink: string;
    canvas: string;
    card: string;
    muted: string;
    border: string;
};
declare function SignInScreen({ brand, heading, lede, action, googleAction, forgotHref, plansHref, returnTo, expired, failed, notice, }: {
    brand: SignInBrandFace;
    heading: string;
    lede: string;
    action: string;
    googleAction?: string;
    forgotHref: string;
    plansHref?: string;
    returnTo: string;
    expired?: boolean;
    failed?: boolean;
    notice?: string;
}): react_jsx_runtime.JSX.Element;

/**
 * Account settings: Google (link or unlink) and Password (set or change).
 * The account must keep at least one method.
 */
declare function SignInMethods({ googleLinked, hasPassword, linkGoogleAction, unlinkGoogleAction, passwordAction, returnTo, saved, error, }: {
    googleLinked: boolean;
    hasPassword: boolean;
    linkGoogleAction: string;
    unlinkGoogleAction: string;
    passwordAction: string;
    returnTo?: string;
    saved?: string;
    error?: string;
}): react_jsx_runtime.JSX.Element;

export { type SignInBrandFace, SignInMethods, SignInScreen };
