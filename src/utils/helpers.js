// A simple helper for icon mapping
import { Home, User, Users, Mail, Phone, MapPin, Clock, Calendar, Search, Menu, X, Plus, Minus, Edit, Trash, Download, Upload, ArrowRight, ArrowLeft, ArrowUp, ArrowDown, ChevronRight, ChevronLeft, ChevronUp, ChevronDown, Check, Star, Heart, Eye, Settings, Filter, Grid, List, ShoppingCart, Package, Truck, CreditCard, Building, Globe, Camera, Image, Smartphone, Laptop, Monitor, Wifi, Battery, Zap, Cpu, HardDrive, MessageCircle, Send, Share, Link, Bell, Volume2, Play, Pause, Stop, SkipForward, SkipBack, Volume, VolumeX } from 'lucide-react';

export const getIcon = (iconName) => {
  const icons = {
    Home, User, Users, Mail, Phone, MapPin, Clock, Calendar, Search, Menu, X, Plus, Minus, Edit, Trash, Download, Upload, ArrowRight, ArrowLeft, ArrowUp, ArrowDown, ChevronRight, ChevronLeft, ChevronUp, ChevronDown, Check, Star, Heart, Eye, Settings, Filter, Grid, List, ShoppingCart, Package, Truck, CreditCard, Building, Globe, Camera, Image, Smartphone, Laptop, Monitor, Wifi, Battery, Zap, Cpu, HardDrive, MessageCircle, Send, Share, Link, Bell, Volume2, Play, Pause, Stop, SkipForward, SkipBack, Volume, VolumeX
  };
  return icons[iconName] || null;
};

// Simple form submission simulation
export const simulateFormSubmission = (formData) => {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("Form data submitted:", formData);
      // Simulate success or failure
      if (formData.name && formData.email) {
        resolve({ success: true, message: "Pesan Anda telah terkirim!" });
      } else {
        resolve({ success: false, message: "Gagal mengirim pesan. Mohon lengkapi semua kolom." });
      }
    }, 1500);
  });
};