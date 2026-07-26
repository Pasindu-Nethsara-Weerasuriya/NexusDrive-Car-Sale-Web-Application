import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {

    // check if the browser has auth token

    const auth_token = request.cookies.get("auth_token")?.value;    

    // check if the browser has auth token

    const {pathname} = request.nextUrl; ///get the path user request

    if(pathname.startsWith("/dashboard") && !auth_token){

        ///if user trying to goin dashboard and if dont have Authtoken

        return NextResponse.redirect(new URL("/", request.url)); //redirect to the login page directly

    }

    if(pathname === "/" && auth_token) {

        //if user login and have the access token and try to go again to the login page

        return NextResponse.redirect(new URL("/dashboard", request.url)); //redirect directly to the dashboard

    }

    return NextResponse.next();

}

// config

export const config = {

    matcher:["/dashboard/:path*", "/"] // dashboard and every page catch from here

}

// config
