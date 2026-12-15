import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyLeave, submitLeave } from "../../features/leave/leaveSlice";
import useCan from "../../hooks/useCan";
import LeaveRequestForm from "../../components/LeaveRequestForm";
import LeaveTable from "../../components/LeaveTable";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function MyLeave() {
  const dispatch = useDispatch();
  const can = useCan();
  const user = useSelector((s) => s.auth.user);
  const { items, status, error } = useSelector((s) => s.leave);

  useEffect(() => {
    dispatch(fetchMyLeave(user.id));
  }, [dispatch, user.id]);

  // ManageLeave shares this slice and may have loaded everyone's requests
  const mine = items.filter((r) => r.userId === user.id);

  return (
    <main className="container stack">
      <h1>My leave</h1>
      {can("leave:create") && (
        <LeaveRequestForm
          // unwrap() turns a rejected thunk back into a thrown error
          onSubmit={(request) =>
            dispatch(submitLeave({ userId: user.id, request })).unwrap()
          }
        />
      )}
      <h2>History</h2>
      {status === "loading" ? <LoadingSpinner /> : <LeaveTable requests={mine} />}
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
    </main>
  );
}
