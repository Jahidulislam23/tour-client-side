import React from 'react';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';

const JoinAsTourGuide = () => {
      const { register, handleSubmit, reset } = useForm();
//   const [showModal, setShowModal] = useState(false);

  const onSubmit = (data) => {
    console.log('Application Submitted:', data);
    // setShowModal(true);
                    const Toast = Swal.mixin({
                      toast: true,
                      position: "top-end",
                      showConfirmButton: false,
                      timer: 3000,
                      timerProgressBar: true,
                      didOpen: (toast) => {
                        toast.onmouseenter = Swal.stopTimer;
                        toast.onmouseleave = Swal.resumeTimer;
                      },
                    });
                    Toast.fire({
                      icon: "success",
                      title: "JoinAsTourGuide successfully",
                    });
    reset();
  };
    return (
         <div className="max-w-xl mx-auto mt-10 bg-base-200 p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Tour Guide Application</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Application Title */}
        <div>
          <label className="label">Application Title</label>
          <input
            type="text"
            {...register("title", { required: true })}
            placeholder="Ex: Enthusiastic Adventurer"
            className="input input-bordered w-full"
          />
        </div>

        {/* Why wants to be a Tour Guide */}
        <div>
          <label className="label">Why do you want to be a Tour Guide?</label>
          <textarea
            {...register("reason", { required: true })}
            placeholder="Write your motivation..."
            className="textarea textarea-bordered w-full"
            rows={4}
          ></textarea>
        </div>

        {/* CV Link */}
        <div>
          <label className="label">CV Link (Google Drive or others)</label>
          <input
            type="url"
            {...register("cvLink", { required: true })}
            placeholder="https://drive.google.com/..."
            className="input input-bordered w-full"
          />
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-primary w-full">
          Submit Application
        </button>
      </form>
      

      {/* DaisyUI Modal */}
      {/* {showModal && (
        <dialog id="success_modal" className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Application Submitted!</h3>
            <p className="py-4">Thank you for applying to be a Tour Guide. We'll contact you soon.</p>
            <div className="modal-action">
              <form method="dialog">
                <button
                  className="btn"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
              </form>
            </div>
          </div>
        </dialog>
      )} */}
    </div>
    );
};

export default JoinAsTourGuide;