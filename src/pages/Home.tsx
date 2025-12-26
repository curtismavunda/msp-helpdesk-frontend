import React from 'react';
import { Link } from 'react-router-dom';
import { LifeBuoy, Shield, Zap } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <nav className="flex items-center justify-between p-6 lg:px-8 border-b border-gray-100">
        <div className="flex lg:flex-1">
          <Link to="/" className="-m-1.5 p-1.5 text-2xl font-bold text-blue-600">
            MSP Helpdesk
          </Link>
        </div>
        <div className="flex gap-x-12">
          <Link to="/create-ticket" className="text-sm font-semibold leading-6 text-gray-900">
            Submit a Ticket
          </Link>
          <Link to="/login" className="text-sm font-semibold leading-6 text-gray-900">
            Agent Login
          </Link>
        </div>
      </nav>

      <main>
        <div className="relative isolate px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                Reliable IT Support for Your Business
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Streamline your IT operations with our professional helpdesk solution. Fast, efficient, and always here to help.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link
                  to="/create-ticket"
                  className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Faster Support</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to manage IT issues
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3">
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  Quick Response
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">Our agents are ready to tackle your issues with lightning speed.</dd>
              </div>
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  Secure Handling
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">Your data and issues are handled with the highest security standards.</dd>
              </div>
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
                    <LifeBuoy className="h-6 w-6 text-white" />
                  </div>
                  Expert Support
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">Access to a team of experienced IT professionals.</dd>
              </div>
            </dl>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
