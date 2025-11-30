import { useSelector, useDispatch } from 'react-redux';
import { setUser, setToken, logout } from '@/store/userSlice';
export default function useAuth() {
    const user = useSelector(s => s.user.user);
    const dispatch = useDispatch();
    return {
        user,
        setUser: (u) => dispatch(setUser(u)),
        setToken: (t) => dispatch(setToken(t)),
        logout: () => dispatch(logout())
    };
}
